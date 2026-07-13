import api from "../api/axios";

export const sendMessage = async (slug, message) => {

    const response = await api.post(

        `/chat/${slug}`,

        {

            message

        }

    );

    return response.data;

};

export const sendMessageStream = async (slug, message, onChunk) => {
    try {
        const response = await fetch(`http://localhost:5000/api/chat/${slug}`, { // Apna backend port dalna
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // Agar authentication token hai toh yaha daal dena:
                // 'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({ message })
        });

        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value, { stream: true });
            
            // SSE chunks generally "data: {...}\n\n" format me hote hain
            const lines = chunk.split('\n');
            for (const line of lines) {
                if (line.startsWith('data: ')) {
                    const dataStr = line.replace('data: ', '').trim();
                    if (dataStr === '[DONE]') {
                        return; // Stream khatam
                    }
                    try {
                        const parsed = JSON.parse(dataStr);
                        if (parsed.text) {
                            onChunk(parsed.text); // Har word frontend state me jayega
                        }
                    } catch (e) {
                        // ignore malformed JSON 
                    }
                }
            }
        }
    } catch (error) {
        console.error("Streaming error:", error);
        throw error;
    }
};