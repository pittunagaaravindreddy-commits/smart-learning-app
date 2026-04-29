const API_BASE_URL = 'http://localhost:5000/api';

export const fetchQuestions = async (subject, difficulty) => {
    let url = `${API_BASE_URL}/questions`;
    if (subject || difficulty) {
        url += '?';
        if (subject) url += `subject=${subject}&`;
        if (difficulty) url += `difficulty=${difficulty}`;
    }
    const response = await fetch(url);
    return response.json();
};

export const fetchQuotes = async () => {
    const response = await fetch(`${API_BASE_URL}/quotes`);
    return response.json();
};

export const fetchAchievements = async () => {
    const response = await fetch(`${API_BASE_URL}/achievements`);
    return response.json();
};

export const loginUser = async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    return response.json();
};
