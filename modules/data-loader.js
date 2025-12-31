const https = require('https');

async function loadData(url) {
  const result = {
    data: [],
    isLoading: true,
    error: null
  };
  
  return new Promise((resolve) => {
    https.get(url, (response) => {
      let data = '';
      
      response.on('data', (chunk) => {
        data += chunk;
      });
      
      response.on('end', () => {
        result.isLoading = false;
        try {
          result.data = JSON.parse(data);
        } catch (error) {
          result.error = error.message;
        }
        resolve(result);
      });
      
    }).on('error', (error) => {
      result.isLoading = false;
      result.error = error.message;
      resolve(result);
    });
  });
}

module.exports = { loadData };