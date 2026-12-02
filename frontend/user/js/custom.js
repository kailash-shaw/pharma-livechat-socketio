// for search and advance search//
(function (jQuery) {	
  
  jQuery(".advance_search_btn a").click(function(){
    jQuery(".advance_search_container_two").slideToggle("slow", function(){   });
	jQuery(".resource_search_container").toggleClass("active_advance_search");
	});
})(jQuery);

// ---------------------- Chat Bot 

$(document).ready(function(){
  
  $('.message-icon').click(function(){
    $('.chat').fadeToggle(500);
  });
  
  // for nicescroll
  // $('.messages-box').niceScroll({
  //   cursorcolor:'#5290F5',
  //   cursoropacitymin:0.7,
  //   cursorborder:'none',
  //   cursorborderradius: "3px",
  //   scrollspeed: 400,
  //   background: "#ddd",
  //   railoffset: {left: 7},
  //   cursorwidth :'4px'
  // });
  
  // form submit
  $('form').submit(function(e){
    e.preventDefault();
    var $messagesBox = $( ".messages-box" ),
        messagesBoxHeight = $messagesBox[0].scrollHeight,
        message = $('input', this).val(),
        messageLength = message.length;
        
        if(messageLength > 0){
          $('input', this).removeClass('error');
          $messagesBox.append('<div class="message"><i class="fa fa-close"></i> <p>' + message +'</p></div>');
        }else{
          $('input', this).addClass('error');
        }
        
        $('input',this).val('');
        $('input',this).focus();
    
     // scroll to see last message
     $messagesBox.scrollTop( messagesBoxHeight );
    
  });  // form
  
  // delete massage
  $(document).on('click', '.fa-close', function(){ 
     $(this).parent().fadeOut(500,function(){
      $(this).remove();
      });
   }); 
  
  // mouse enter add class
  $(document).on('mouseenter', '.fa-close', function(){
    $(this).parent().addClass('active');
  });
  
  // mouse leave remove class
  $(document).on('mouseleave', '.fa-close', function(){
    $(this).parent().removeClass('active');
  });
  
});  // document ready

  











//$('.datepicker').datepicker();


$(document).ready(function() {
	$(".fa-search").click(function() {
	   $(".search-box").toggle();
	   $("input[type='text']").focus();
	 });

});

$(document).ready(function () {
	 $('.bxslider').bxSlider({
		auto: true,
        speed: 500,  
        pause: 5000, 
        mode: 'horizontal',
        pager: true, 
        captions: true,
	 });
	
	
	function readURL(input) {
		if (input.files && input.files[0]) {
			var reader = new FileReader();
			reader.onload = function(e) {
				$('#imagePreview').css('background-image', 'url('+e.target.result +')');
				$('#imagePreview').hide();
				$('#imagePreview').fadeIn(650);
			}
			reader.readAsDataURL(input.files[0]);
		}
	}
	$("#imageUpload").change(function() {
		readURL(this);
	});
	
});
// Example starter JavaScript for disabling form submissions if there are invalid fields
(function() {
  "use strict";
  window.addEventListener("load", function() {
    var form = document.getElementById("needs-validation");
    form.addEventListener("submit", function(event) {
      if (form.checkValidity() == false) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add("was-validated");
    }, false);
  }, false);
}());


$(document).ready(function(){
  $(".start_chat").click(function(){
    $(".chat-body").toggleClass("hide");
	$(".chat-start").addClass("hide");
	$(".chats").removeClass("hide");
  });
});


$(document).ready(function(){
  $(".contacts-link").click(function(){
    $("#chatContactsList").toggleClass("hide");
	$(".chat-start").removeClass("hide");
  });
  $(".want-to-rate").click(function(){
	  $(".rateing_holder").removeClass("hide");
	$(".really_end_chat").toggleClass("hide");
	$(".footer-modal-first").toggleClass("hide");
  });
});

//$('body').on('hidden.bs.modal', '.modal', function () {
//     $(this).removeData('bs.modal');
//});

