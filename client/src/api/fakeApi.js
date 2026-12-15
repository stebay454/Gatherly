export default async function checkEmailTaken(email){
   const response = await fetch(`/api/emails/check?email=${encodeURIComponent(email)}`);
   if(!response.ok){
    throw new Error(`Http error! Status: ${response.status}`);
   }
   const data = await response.json();
   return data.taken;
}

export async function submitSignup(result){

  const payload = {
    username: result ?. username,
    email: result ?. email,
    password: result ?. password,
    country: result ?. country,
  }
   const response = await fetch(`/api/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  
   const data = await response.json().catch(() => ({}));
   if(!response.ok){
    const error = new Error(data ?. error || 'Error happened trying to submit.');
    error.status = response.status;
    error.fields = data ?.fields ?? null;
    throw error;
  } 
}

export async function checkPromo(promo){
  const response = await fetch(`/api/promo/validate?promo=${encodeURIComponent(promo)}`);
  if(!response.ok){
    throw new Error(`Http error! Status: ${response.status}`);
   }
   const data = await response.json();
   return data.valid;
}

export async function submitOrder(data){
 const payload = {
   quantity: data ?. quantity,
   attendees: data ?. attendees,
   address: data ?. address,
   city: data ?. city,
   cardNumber: data ?. cardNumber,
   expiry: data ?. expiry,
   cvc: data ?. cvc,
   promo: data ?. promo
 } 
 const response = await fetch(`/api/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
 });

  const result = await response.json().catch(() => ({}));
   if(!response.ok){
    const error = new Error(result ?. error || 'Error happened trying to submit.');
    error.status = response.status;
    error.fields = result ?.fields ?? null;
    throw error;
}
}