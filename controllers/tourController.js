const Tour = require('../models/Tour');

// ─────────────────────────────────────────────────────────
// @desc    Get all tours (with filter, sort, search)
// @route   GET /api/tours
// @access  Public
// ─────────────────────────────────────────────────────────
exports.getTours = async (req, res) => {
  try {
    const { region, category, search, sort, featured } = req.query;

    // Build MongoDB query
    let query = {};
    if (region)   query.region   = region;
    if (category) query.category = category;
    if (featured) query.featured = true;
    if (search) {
      query.$or = [
        { title:       { $regex: search, $options: 'i' } },
        { destination: { $regex: search, $options: 'i' } },
        { state:       { $regex: search, $options: 'i' } },
      ];
    }

    // Sort options
    let sortObj = { featured: -1, createdAt: -1 };
    if (sort === 'price_asc')  sortObj = { 'price.midRange': 1 };
    if (sort === 'price_desc') sortObj = { 'price.midRange': -1 };
    if (sort === 'rating')     sortObj = { rating: -1 };

    const tours = await Tour.find(query).sort(sortObj);
    res.json({ success: true, count: tours.length, tours });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────────────
// @desc    Get single tour by tourId
// @route   GET /api/tours/:id
// @access  Public
// ─────────────────────────────────────────────────────────
exports.getTourById = async (req, res) => {
  try {
    const tour = await Tour.findOne({ tourId: parseInt(req.params.id) });
    if (!tour) return res.status(404).json({ success: false, message: 'Tour not found' });
    res.json({ success: true, tour });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────────────
// @desc    🤖 AI Budget Optimizer — Special Feature
// @route   POST /api/tours/ai-optimizer
// @access  Protected (JWT)
// ─────────────────────────────────────────────────────────
exports.aiOptimizer = async (req, res) => {
  try {
    const { destination, budget, travelers, month } = req.body;

    if (!destination || !budget) {
      return res.status(400).json({ success: false, message: 'Destination and budget are required' });
    }

    // Find tours matching the destination
    const matched = await Tour.find({
      $or: [
        { title:       { $regex: destination, $options: 'i' } },
        { destination: { $regex: destination, $options: 'i' } },
        { state:       { $regex: destination, $options: 'i' } },
        { region:      { $regex: destination, $options: 'i' } },
      ],
    });

    // If no exact match, use all tours as fallback
    const pool = matched.length ? matched : await Tour.find({});

    const perPerson = parseFloat(budget) / (parseInt(travelers) || 1);
    const months    = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const monthName = months[parseInt(month) || new Date().getMonth()];

    // Score each tour on 4 dimensions
    const scored = pool.map((tour) => {
      let score = 0;

      // 1. Budget fit (0–40 points)
      const diff = Math.abs(tour.price.midRange - perPerson);
      const budgetScore = Math.max(0, 40 - (diff / perPerson) * 40);
      score += budgetScore;

      // 2. Rating (0–30 points)
      score += (tour.rating / 5) * 30;

      // 3. Featured bonus (0–15 points)
      if (tour.featured) score += 15;

      // 4. Season match (0–15 points)
      if (tour.bestSeason && tour.bestSeason.includes(monthName)) score += 15;

      // Determine best budget type for this user
      const bestType = perPerson < tour.price.budget * 1.1  ? 'budget'
                     : perPerson > tour.price.luxury  * 0.8 ? 'luxury'
                     : 'midRange';

      return {
        tour,
        score:        Math.round(score),
        bestType,
        priceForGroup: (tour.price[bestType] || tour.price.midRange) * (parseInt(travelers) || 1),
        aiInsight: {
          trend: tour.ai?.trend || 'stable',
          msg:   tour.ai?.msg   || 'Good time to book',
        },
      };
    });

    // Sort by AI score descending
    scored.sort((a, b) => b.score - a.score);
    const top5 = scored.slice(0, 5);

    res.json({
      success:         true,
      totalBudget:     parseFloat(budget),
      perPersonBudget: perPerson,
      travelers:       parseInt(travelers) || 1,
      recommendations: top5,
      aiSummary: matched.length
        ? `For ₹${Number(budget).toLocaleString('en-IN')} across ${travelers} traveler(s) — best pick: ${top5[0]?.tour.title}`
        : `No exact match for "${destination}". Showing best alternatives from all regions.`,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
