






document.addEventListener('click', function(e) {


   //console.log(e.target.parentElement.parentElement);
   /*let parent =  e.target.parentElement.parentElement;
   let originalPhoto = parent.children;*/



   /*let originalPhoto = e.target.parentElement.parentElement.querySelectorAll(".gallery-item");

   let outSliderPhoto=``;

   for(let i = 0; i<originalPhoto.length; i++){

      outSliderPhoto +=`<img src=${originalPhoto[i].getAttribute('data-photo')}/>`;
      if(){}

     // console.log(originalPhoto[i]);
   }
   console.log(outSliderPhoto);*/

/******************************************/
    let bodyForGallery = document.querySelector("body");
    let forGalleryHtml = document.querySelector("html");
    //let forGalleryBtnClose = document.querySelector(".galleryPhoto__btnClose");
    
 
    if(e.target.classList.contains('gallery-item__img')){
 
       if(!document.querySelector(".galleryPopup__substrate")){
 
          renderGalleryPhoto(e, bodyForGallery);
         // forGalleryHtml.classList.add('hideScroll');
 
 
       }
       else{
          document.querySelector(".galleryPopup__substrate").remove();
          document.querySelector(".galleryPopup").remove();
          renderGalleryPhoto(e, bodyForGallery);
          
       
       }
    }
 
    if(e.target.classList.contains('galleryPopup__substrate')){
       document.querySelector(".galleryPopup__substrate").remove();
       document.querySelector(".galleryPopup").remove();
       //forGalleryHtml.classList.remove('hideScroll');
    }
 //e.target.classList.contains
    if(e.target.classList.contains('galleryPhoto__btnClose')){
       document.querySelector(".galleryPopup__substrate").remove();
       document.querySelector(".galleryPopup").remove();
      // forGalleryHtml.classList.remove('hideScroll');
    }
 





   if(e.target.classList.contains('galleryPhoto__next')){
     
     let gallery_slids = document.querySelectorAll('.galleryPhoto__wrapper img');
     // console.log(gallery_slids[0]);


      let coutSlidsGallery = gallery_slids.length-1; 
      console.log(coutSlidsGallery);
      for(let i = 0; i<gallery_slids.length; i++){

         if(coutSlidsGallery <= i){
            return false;
         }

         if(gallery_slids[i].style.display == 'block' ){
           
            gallery_slids[i].style.display = 'none';
            gallery_slids[i+1].style.display = 'block';
            //brake;
         }



      }

   }

   if(e.target.classList.contains('galleryPhoto__prev')){
     
      let gallery_slids = document.querySelectorAll('.galleryPhoto__wrapper img');
 
       let coutSlidsGallery = gallery_slids.length-1; 
       console.log(coutSlidsGallery);

       for(let i = 0; i<gallery_slids.length; i++){
       


 
          if(gallery_slids[i].style.display == 'block' ){

            
            if(i==0){
               return false;
            }
            
            console.log(i);

             gallery_slids[i].style.display = 'none';
             gallery_slids[i-1].style.display = 'block';
            // break;
          }
 
 
 
       }
 
    }



 
 });
 
 
 
 
    function renderGalleryPhoto(e, bodyForGallery){
 
 
      let elementPhoto =  e.target.parentElement.getAttribute('data-num');


      let parent =  e.target.parentElement.parentElement;
      let originalPhoto = parent.children;
      console.log(elementPhoto  );


      let outSliderPhoto=``;
      for(let i = 0; i<originalPhoto.length; i++){

        
         if(elementPhoto == i){

            outSliderPhoto +=`<img src='${originalPhoto[i].getAttribute('data-photo')}' style='display:block' />`;

         }
         else{
            outSliderPhoto +=`<img src='${originalPhoto[i].getAttribute('data-photo')}' style='display:none' />`;
         }
         
        // console.log(originalPhoto[i]);
      }
      console.log(outSliderPhoto);


       let photo = e.target.parentElement.getAttribute('data-photo');

       console.log(photo);

 
      /* let structyre = `<div class="galleryPhoto">
                            <div class="galleryPhoto__wrapperBtns">   
                               <button class="galleryPhoto__btnClose">  
                                 X <!--svg class="galleryPhoto__btnClose-icon" width= "100%" height="100%" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg-->
                               </button>  
                            </div>  
                            <div class="galleryPhoto__wrapper">
                               <img class="galleryPhoto__img" src=${photo}> 
                            </div>
                         </div>`;*/

      let structyre = `<div class="galleryPhoto">
                           <div class="galleryPhoto__wrapperBtns">   
                              <button class="galleryPhoto__btnClose">  
                              X <!--svg class="galleryPhoto__btnClose-icon" width= "100%" height="100%" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg-->
                              </button>  
                           </div>  
                           <div class="galleryPhoto__wrapper">
                              ${outSliderPhoto}
                           </div>
                           <button class="galleryPhoto__prev">Prev</button>
                           <button class="galleryPhoto__next">Next</button>
                        </div>`;













 
      let elem = document.createElement("div");
       elem.classList.add('galleryPopup__substrate');
     //  elem.innerHTML = structyre;
       bodyForGallery.appendChild(elem);
 
 
       let elemWind = document.createElement("div");
       elemWind.classList.add('galleryPopup');
       elemWind.innerHTML = structyre;
       bodyForGallery.appendChild(elemWind);



 
 



 
      // bodyForGallery.classList.add('hideScroll');
 
 
 
 
 
    }




