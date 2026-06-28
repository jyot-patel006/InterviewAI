import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
});

export const saveVoiceAssistantHistory = async ({ messages, startedAt, endedAt, durationSeconds }) => {
    const response = await api.post("/api/voice/history", {
        messages,
        startedAt,
        endedAt,
        durationSeconds
    });
    return response.data;
};

export const getVoiceAssistantHistory = async () => {
    const response = await api.get("/api/voice/history");
    return response.data;
};
