import availableTimeService from "../../services/repairScheduling/availableTimeService.js";

const availableTimeController = {
  getAvailableTime: async (req, res) => {
    try {
      const { date } = req.query;
      const availableTime = await availableTimeService.getAvailableTime(date);
      console.log(availableTime);
      res.status(200).json(availableTime);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default availableTimeController;
