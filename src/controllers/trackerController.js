const prisma = require('../db/prisma')

exports.createTracker = async (req, res) => {
  try {
    const { name, url } = req.body

    if (!name || !url) {
      return res.status(400).json({
        success: false,
        message: 'Name and URL required'
      })
    }

    const tracker = await prisma.tracker.create({
      data: {
        name,
        url
      }
    })

    res.status(201).json({
      success: true,
      data: tracker
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Failed to create tracker'
    })
  }
}

exports.getTrackers = async (req, res) => {
  try {
    const trackers = await prisma.tracker.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })

    res.json({
      success: true,
      data: trackers
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Failed to fetch trackers'
    })
  }
}

exports.deleteTracker = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.tracker.delete({
      where: {
        id: Number(id)
      }
    })

    res.json({
      success: true,
      message: 'Tracker deleted'
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Failed to delete tracker'
    })
  }
}

exports.pauseTracker = async (req, res) => {
  try {
    const { id } = req.params

    const tracker = await prisma.tracker.update({
      where: {
        id: Number(id)
      },
      data: {
        status: 'paused'
      }
    })

    res.json({
      success: true,
      data: tracker
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Failed to pause tracker'
    })
  }
}

exports.resumeTracker = async (req, res) => {
  try {
    const { id } = req.params

    const tracker = await prisma.tracker.update({
      where: {
        id: Number(id)
      },
      data: {
        status: 'active'
      }
    })

    res.json({
      success: true,
      data: tracker
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Failed to resume tracker'
    })
  }
}

exports.updateTracker = async (req, res) => {
  try {
    const { id } = req.params
    const { name, url } = req.body

    const tracker = await prisma.tracker.update({
      where: {
        id: Number(id)
      },
      data: {
        name,
        url
      }
    })

    res.json({
      success: true,
      data: tracker
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Failed to update tracker'
    })
  }
}

exports.getTrackerHistory = async (req, res) => {
  try {
    const { id } = req.params

    const history = await prisma.history.findMany({
      where: {
        trackerId: Number(id)
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    res.json({
      success: true,
      data: history
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Failed to fetch history'
    })
  }
}