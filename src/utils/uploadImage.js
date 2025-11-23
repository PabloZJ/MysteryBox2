import Resizer from 'react-image-file-resizer';

export const uploadToImgBB = async (file) => {
    return new Promise((resolve, reject) => {
        Resizer.imageFileResizer(
            file,
            1024,         // maxWidth (número)
            1024,         // maxHeight (número)
            'WEBP',       // format (string)
            80,           // quality (número)
            0,            // rotation (número)
            async (uri) => {  // callback (función)
                try {
                    if (!uri || typeof uri !== 'string') {
                        reject(new Error("Error al procesar imagen"));
                        return;
                    }   

                    const base64 = uri.split(',')[1];
                    if (!base64) {
                        reject(new Error("Base64 inválido"));
                        return;
                    }

                    const formData = new FormData();
                    formData.append('image', base64);

                    const response = await fetch(
                        `https://api.imgbb.com/1/upload?key=debac991870a84f22cd0b854760f157e`,
                        { method: 'POST', body: formData }
                    );

                    const result = await response.json();

                    if (result.success) {
                        resolve({
                            url: result.data.url,
                            preview: uri,
                        });
                    } else {
                        reject(new Error(result.error?.message || "Error al subir"));
                    }
                } catch (err) {
                    reject(err);
                }
            },
            'base64'
        );
    });
};