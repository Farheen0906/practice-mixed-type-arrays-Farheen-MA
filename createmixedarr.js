//Task 1: Create the Profile.

let userProfile = ["Henry", 35, true, {location: "Delaware"}, ["Basketball", "Hiking"]];
console.log("Profile information: ");
console.log(userProfile);

/*
Task 2: Access and Log Profile Details.
● The user’s name.
● The second hobby from the hobbies array.
*/

console.log("User Name: " + userProfile[0]);
console.log("Second Hobby is : " + userProfile[4][1]);

/*
Task 3: Modify the Profile. Make the following updates:
● Update the user’s age to a new value.
● Add a new hobby to the hobbies array.
*/

userProfile[1]= 25;
userProfile[4][2]="Camping";

//Task 4: Display the Updated Profile. Log the entire updated profile to verify the changes.
console.log("Updated Profile information: ");
console.log(userProfile);