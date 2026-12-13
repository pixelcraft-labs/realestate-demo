const u=(id)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;
export const homes=[
{id:1,type:"House",title:"Family house with garden",area:"Maple Avenue",price:385000,beds:4,baths:3,sqft:2100,lat:40.7282,lng:-73.9942,img:u("photo-1568605114967-8130f3a36994")},
{id:2,type:"Apartment",title:"Bright 2-bed apartment",area:"City Centre",price:165000,beds:2,baths:1,sqft:950,lat:40.7411,lng:-74.0018,img:u("photo-1545324418-cc1a3fa10c00")},
{id:3,type:"Villa",title:"Modern villa with pool",area:"Hillside Park",price:690000,beds:5,baths:4,sqft:3400,lat:40.7580,lng:-73.9855,img:u("photo-1512917774080-9991f1c4c750")},
{id:4,type:"House",title:"Renovated starter home",area:"Station Road",price:210000,beds:3,baths:2,sqft:1400,lat:40.7128,lng:-74.0060,img:u("photo-1564013799919-ab600027ffc6")},
{id:5,type:"Apartment",title:"Penthouse with city views",area:"Harbour Quarter",price:455000,beds:3,baths:2,sqft:1650,lat:40.7061,lng:-73.9969,img:u("photo-1580587771525-78b9dba3b914")},
{id:6,type:"House",title:"Modern corner house",area:"Green Valley",price:320000,beds:3,baths:2,sqft:1800,lat:40.7484,lng:-73.9857,img:u("photo-1600585154340-be6161a56a0c")}];
export const money=(n)=>"$"+n.toLocaleString("en-US");
