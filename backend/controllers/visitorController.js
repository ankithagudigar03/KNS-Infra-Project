
const Visitor = require("../models/Visitor");

const trackVisitor = async (req, res) => {
  try {
    const {
      visitorId,
      device,
      browser,
      operatingSystem,
      screenResolution,
      networkType,
      page,
      timeSpent,
      clicks,
    } = req.body;

    // Check visitor ID
    if (!visitorId) {
      return res.status(400).json({
        message: "Visitor ID is required",
      });
    }

    // Validate activity values
    const seconds = Number(timeSpent);
    const clickCount = Number(clicks);

    const safeTime = Number.isFinite(seconds)
      ? Math.max(0, Math.min(seconds, 86400))
      : 0;

    const safeClicks = Number.isFinite(clickCount)
      ? Math.max(0, Math.min(clickCount, 10000))
      : 0;

    // Save visitor activity
    const update = {
      $set: {
        device,
        browser,
        operatingSystem,
        screenResolution,
        networkType,
      },
      $inc: {
        totalTimeSpent: safeTime,
        totalClicks: safeClicks,
      },
    };

    if (page) {
      update.$addToSet = {
        pagesVisited: page,
      };
    }

    await Visitor.findOneAndUpdate(
      { visitorId },
      update,
      {
            returnDocument: "after",
            upsert: true,
            runValidators: true,
            setDefaultsOnInsert: true,
            }
    );

    res.status(200).json({
      message: "Visitor activity saved successfully",
    });

  } catch (error) {
    console.error("Visitor Tracking Error:", error.message);

    res.status(500).json({
      message: "Failed to save visitor activity",
    });
  }
};

module.exports = { trackVisitor };
