const prisma = require("../config/prisma");
const bloomFilter = require("../utils/bloomInstance");

const { generateUniqueShortCode } = require("../services/link.service");

const createShortLink = async (req, res) => {
  try {
    const { originalUrl, expiryHours } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        message: "Original URL is required",
      });
    }

    try {
      new URL(originalUrl);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid URL",
      });
    }

    if (
      expiryHours &&
      (!Number.isInteger(expiryHours) ||
        expiryHours < 1 ||
        expiryHours > 24)
    ) {
      return res.status(400).json({
        success: false,
        message: "Expiry hours must be between 1 and 24",
      });
    }

    const expiresAt = new Date();

    expiresAt.setHours(
      expiresAt.getHours() + (expiryHours || 6)
    );

    let link;

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const shortCode =
          await generateUniqueShortCode();

        link = await prisma.link.create({
          data: {
            originalUrl,
            shortCode,
            expiresAt,
            userId: req.user.userId,
          },
        });

        bloomFilter.add(shortCode);

        break;
      } catch (error) {
        if (error.code === "P2002") {
          console.log(
            "Collision detected, retrying..."
          );
          continue;
        }

        throw error;
      }
    }

    if (!link) {
      return res.status(500).json({
        success: false,
        message:
          "Unable to generate unique short URL",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: link,
    });
  } catch (error) {
    console.error("Create Link Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const redirectToOriginalUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    if (!bloomFilter.contains(shortCode)) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found",
      });
    }

    const link = await prisma.link.findUnique({
      where: {
        shortCode,
      },
    });

    if (!link) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found",
      });
    }

    if (new Date() > link.expiresAt) {
      return res.status(410).json({
        success: false,
        message: "Short URL expired",
      });
    }

    await prisma.link.update({
      where: {
        id: link.id,
      },
      data: {
        clickCount: {
          increment: 1,
        },
      },
    });

    return res.redirect(link.originalUrl);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const getMyLinks = async (req, res) => {
  try {
    const links = await prisma.link.findMany({
      where: {
        userId: req.user.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      data: links,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const deleteLink = async (req, res) => {
  try {
    const { id } = req.params;

    const link = await prisma.link.findFirst({
      where: {
        id: Number(id),
        userId: req.user.userId,
      },
    });

    if (!link) {
      return res.status(404).json({
        success: false,
        message: "Link not found",
      });
    }

    await prisma.link.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      success: true,
      message: "Link deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const getLinkAnalytics = async (req, res) => {
  try {
    const { id } = req.params;

    const link = await prisma.link.findFirst({
      where: {
        id: Number(id),
        userId: req.user.userId,
      },
      select: {
        id: true,
        originalUrl: true,
        shortCode: true,
        clickCount: true,
        createdAt: true,
        expiresAt: true,
      },
    });

    if (!link) {
      return res.status(404).json({
        success: false,
        message: "Link not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: link,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const updateLinkExpiry = async (req, res) => {
  try {
    const { id } = req.params;
    const { expiryHours } = req.body;

    if (!Number.isInteger(expiryHours) || expiryHours < 1 || expiryHours > 24) {
      return res.status(400).json({
        success: false,
        message: "Expiry hours must be between 1 and 24",
      });
    }

    const link = await prisma.link.findFirst({
      where: {
        id: Number(id),
        userId: req.user.userId,
      },
    });

    if (!link) {
      return res.status(404).json({
        success: false,
        message: "Link not found",
      });
    }

    const expiresAt = new Date();

    expiresAt.setHours(expiresAt.getHours() + expiryHours);

    const updatedLink = await prisma.link.update({
      where: {
        id: Number(id),
      },
      data: {
        expiresAt,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Expiry updated successfully",
      data: updatedLink,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createShortLink,
  redirectToOriginalUrl,
  getMyLinks,
  deleteLink,
  getLinkAnalytics,
  updateLinkExpiry,
};
