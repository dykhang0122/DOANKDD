import baseService from "../baseService.js";
import DeviceTemplate from "../../models/deviceService/deviceTemplate.model.js";

const deviceTemplateService = {
  ...baseService(DeviceTemplate),
};

export default deviceTemplateService;
