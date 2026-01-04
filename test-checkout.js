// test-checkout.js
const testCheckout = async () => {
  const response = await fetch('http://localhost:3000/api/stripe/checkout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      photoId: 'test-photo-123',
      title: 'Test Photo',
      price: 1999, // $19.99 in cents
      imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9',
    }),
  });
  
  console.log('Status:', response.status);
  const data = await response.json();
  console.log('Response:', data);
};

testCheckout();