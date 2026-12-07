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
    const error = new Error(data ?. error || 'Error happened trying to submit the username.');
    error.status = response.status;
    error.fields = data ?.fields ?? null;
    throw error;
  } 
}

export async function checkPromo(promo){
  const takenPromo = ['promos','codes','peace'];
  if(!promo) return false;
  await new Promise((resolve)=> (setTimeout(resolve,800)));
  const isTaken = takenPromo.includes(promo.toLowerCase().trim());
  return isTaken;
}

export async function submitOrder(data){
 await new Promise((resolve) => setTimeout(resolve,1200));

 if(data?.promo?.toLowerCase().trim() === 'reject'){
  const error = new Error("This order cannot be processed because this promotional code has expired.")
  error.status = 409;
  throw error;
 }
}