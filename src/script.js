let x = "Hello World!";

 class User {
     constructor(name) {
        this.name = name;
     }
     sayHi() {
        alert(this.name);
     }
 }
 let user = new User("John");
 user.sayHi();