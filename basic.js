let user = {
    name: "Sami",
    age: 23,
    greet: function() {
      console.log("Hi, I am " + this.name);
    }
  };
  
  user.greet();  // Hi, I am Sami