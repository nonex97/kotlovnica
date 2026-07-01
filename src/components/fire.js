import React, { useState }  from 'react';

var firebase = require('firebase/app')
require('firebase/auth')
require('firebase/database')

function Fire() {

var firebaseConfig = {
    apiKey: "AIzaSyB7oWjyD0guQbe8BfSdP0JT-B7nC5cc1Jw",
    authDomain: "kotlovnica-fcb10.firebaseapp.com",
    databaseURL: "https://kotlovnica-fcb10.firebaseio.com",
    projectId: "kotlovnica-fcb10",
    storageBucket: "kotlovnica-fcb10.appspot.com",
    messagingSenderId: "714900987280",
    appId: "1:714900987280:web:7bc9211f2ab44d3f"
  };

firebase.initializeApp(firebaseConfig)

let tempPecData = firebase.database().ref('tempPec/')
tempPecData.on('value', function(snapshot) {
    console.log(snapshot.val())
})

return(
null
);
}

export default Fire;