 import { Products } from "./products.js";
 export let Cart=JSON.parse(localStorage.getItem('Cart'))|| [];
console.log(Cart);
export function updateCartQuan(){
   let cq=0;
   Cart.forEach((item)=>{
      cq+=item.quantity;
   });
   return cq;
}
export function saveToStorage(){
   localStorage.setItem('Cart',JSON.stringify(Cart));
}
saveToStorage();

export function loadOrdersHtml(){
   let oh='';
   let total=0;
   Cart.forEach((item)=>{
      let cid=item.itemId;
      let mp;
      Products.forEach((product)=>{
         if(cid==product.id){
            mp=product;
         }
      });
oh+=`<div class=" mt-3 d-block border-bottom" style="height:175px">
            <div class="row d-flex align-items-center">
               <div class="col-6 m-1">
                  <img
                     src="${mp.imageUrl}"
                     alt="image" class="img img-thumbnail" style="height:125px; width:128px">
               </div>
               <div class="col d-flex justify-content-end flex-column">
                  <div class="d-flex justify-content-center align-items-center mb-0 border p-2 rounded " style="width:150px;">
                     <button class="mbutn btn btn-outline-danger"
                     data-id="${cid}">
                        <i class="bi bi-dash"></i>
                     </button>
                     <span class="mx-3 fs-5">${item.quantity}</span>
                     <button class="pbutn btn btn-outline-danger "
                      data-id="${cid}">
                        <i class="bi bi-plus"></i>
                     </button>
                  </div>
                  <p class=" js-delete-${cid} m-0 fw-light js-delete "  data-id="${cid}">Delete</p>
               </div>
               <div class="col d-flex justify-content-end me-1 fw-bold">
                  ₹${item.quantity*mp.price}
               </div>
            </div>
         </div>`;
 total+=item.quantity*mp.price;});
   document.querySelector('.items').innerHTML=`
   ${oh}`;
   document.querySelector('.num').innerText=`
${Cart.length} Products`;
document.querySelector('.js-total').innerHTML=`
Total: ₹${total}`;
console.log(Cart);
qup();
saveToStorage();
deleteFromCart();
}
loadOrdersHtml();
function qup(){
let qabn=document.querySelectorAll('.pbutn');
qabn.forEach((qab)=>{
qab.addEventListener('click',()=>{
   let pid=qab.dataset.id;
   Cart.forEach((item)=>{
      if(pid==item.itemId){
         item.quantity=Number(item.quantity)+1;
      }
   })
  loadOrdersHtml();
});
})

let qsbn=document.querySelectorAll('.mbutn');
qsbn.forEach((qsb)=>{
qsb.addEventListener('click',()=>{
   console.log("iyyivb");
   let pid=qsb.dataset.id;
   
   Cart.forEach((item)=>{
      if(pid==item.itemId){
         item.quantity=Number(item.quantity)-1;
         if(item.quantity===0){
  document.querySelector(`.js-delete-${pid}`).click();
         }
      }
   })
  loadOrdersHtml();
});
})

}
function deleteFromCart(){
document.querySelectorAll('.js-delete').forEach((element)=>{
element.addEventListener('click',()=>{
   let id=element.dataset.id;
   let newCart=[];
   Cart.forEach((item)=>{
     if(id!=item.itemId){
      newCart.push(item);
     }
   });
   Cart=newCart;
   loadOrdersHtml();
})
})}
deleteFromCart();