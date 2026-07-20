import API from "../services/api.js";

const socket = io(new URL(API).origin);

export default socket;
