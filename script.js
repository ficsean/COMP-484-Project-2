$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used.
    
    // Called function to update the name, happiness, and weight of our pet in our HTML
    checkAndUpdatePetInfoInHtml();
  
    // When each button is clicked, it will "call" function for that button (functions are below)
    $('.treat-button').click(clickedTreatButton);
    $('.play-button').click(clickedPlayButton);
    $('.exercise-button').click(clickedExerciseButton);
    $('.nap-button').click(clickedNapButton);
  
    
    // focusin() is triggered when an element receives focus (becomes active)
    // This happens when the user clicks a button
    $('button').focusin(function() {
      $(this).addClass('button-focused');
      // $(this) refers to the specific button element that received focus
      // addClass() adds the 'button-focused' CSS class to this button
      // The CSS class changes the button's background-color
      // This provides visual feedback showing which button is currently selected
    });
    
    // focusout() is triggered when an element loses focus (becomes inactive)
    // This happens when the user clicks away from a button
    $('button').focusout(function() {
      $(this).removeClass('button-focused');
      // $(this) refers to the specific button element that lost focus
      // removeClass() removes the 'button-focused' CSS class from this button
      // This returns the button to its original background-color
      // The visual highlight is removed since the button is no longer selected
    });
  
    
  })
  
    // Add a variable "pet_info" equal to a object with the name (string), weight (number), and happiness (number) of your pet
    var pet_info = {name:"Big Chungus", weight:300, happiness:10, energy:100};
    var commentTimeout; // Store the timeout ID to clear it later
  
    function clickedTreatButton() {
      // Increase pet happiness
      pet_info.happiness += 10;
      // Increase pet weight
      pet_info.weight += 5;
      showPetComment("Mmm, yummy!");
      checkAndUpdatePetInfoInHtml();
    }
    
    function clickedPlayButton() {
      // Conditional if pet is low energy
      if (pet_info.energy < 20) {
        showPetComment("I'm too tired to play...");
        return;
      }
      // Increase pet happiness
      pet_info.happiness += 15;
      // Decrease pet weight
      pet_info.weight -= 5;
      // Decrease energy
      pet_info.energy -= 20;
      showPetComment("This is so much fun!");
      checkAndUpdatePetInfoInHtml();
    }
    
    function clickedExerciseButton() {
      // Conditional if pet is low energy
      if (pet_info.energy < 25) {
        showPetComment("I need rest before exercising...");
        return;
      }
      // Decrease pet happiness
      pet_info.happiness -= 5;
      // Decrease pet weight
      pet_info.weight -= 10;
      // Decrease energy
      pet_info.energy -= 25;
      showPetComment("Exercise is hard work!");
      checkAndUpdatePetInfoInHtml();
    }
    
    function clickedNapButton() {
      // Restore energy
      pet_info.energy += 40;
      // Weight gain
      pet_info.weight += 2;
      // Happiness gain
      pet_info.happiness += 5;
      showPetComment("*yawn* That was a good nap!");
      checkAndUpdatePetInfoInHtml();
    }
    
    function showPetComment(comment) {
      // Clear any existing timeout to prevent fade out
      if (commentTimeout) {
        clearTimeout(commentTimeout);
      }
      
      // Stop ongoing animation and show the comment
      $('.pet-comment').stop(true, true).text(comment).fadeIn();
      
      // Set new timeout and store its ID
      commentTimeout = setTimeout(function() {
        $('.pet-comment').fadeOut();
      }, 3000);
    }
  
    function checkAndUpdatePetInfoInHtml() {
      checkWeightAndHappinessBeforeUpdating();  
      updatePetInfoInHtml();
    }
    
    function checkWeightAndHappinessBeforeUpdating() {
      // Add conditional so if weight is lower than zero.
      if (pet_info.weight < 0) {
        pet_info.weight = 0;
      }
      if (pet_info.happiness < 0) {
        pet_info.happiness = 0;
      }
      if (pet_info.energy < 0) {
        pet_info.energy = 0;
      }
      if (pet_info.energy > 100) {
        pet_info.energy = 100;
      }
    }
    
    // Updates your HTML with the current values in your pet_info object
    function updatePetInfoInHtml() {
      $('.name').text(pet_info['name']);
      $('.weight').text(pet_info['weight']);
      $('.happiness').text(pet_info['happiness']);
      $('.energy').text(pet_info['energy']);
    }
  