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
        const decoder = new TextDecoder('utf-8');
        let buffer = '';

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
                const cleanedLine = line.trim();
                if (!cleanedLine.startsWith('data: ')) continue;

                const dataStr = cleanedLine.replace('data: ', '').trim();
                if (dataStr === '[DONE]') {
                    return;
                }

                try {
                    const parsed = JSON.parse(dataStr);
                    if (parsed.text) {
                        onChunk(parsed.text);
                    }
                } catch (e) {
                    // Ignore partial/malformed JSON from split chunks
                }
            }
        }
    } catch (error) {
        console.error("Streaming error:", error);
        throw error;
    }
};