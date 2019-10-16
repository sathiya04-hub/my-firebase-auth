import React, { Component } from 'react';
import logo from './logo.svg';
import './App.css';
import firebase from "firebase";
import StyledFirebaseAuth from "react-firebaseui/StyledFirebaseAuth";
import { TwitterTimelineEmbed, TwitterShareButton, TwitterFollowButton, TwitterHashtagButton, TwitterMentionButton, TwitterTweetEmbed, TwitterMomentShare, TwitterDMButton, TwitterVideoEmbed, TwitterOnAirButton } from 'react-twitter-embed';

firebase.initializeApp({
      apiKey: "AIzaSyBK4SCBgb6DeB2NMEhEXSHdpgFqstUArF4",
      authDomain: "fir-auth-b3fc7.firebaseapp.com"
})

class App extends Component {
  state = { isSignedIn:false }
  uiConfig = { 
    signInFlow: "popup",
    signInOptions: [
      firebase.auth.TwitterAuthProvider.PROVIDER_ID
    ],
    callbacks:{
      signInSuccess: () => false
    }

  }
  componentDidMount = () =>{   
    firebase.auth().onAuthStateChanged(user => {
      const currentUser = user; 
      //console.log(currentUser);
      this.setState({isSignedIn: !!user})
    })
  }
  render() {
    return (
      <div className="App">
        {this.state.isSignedIn ? (
          <span>
            <div className="signOut"><a onClick={() => firebase.auth().signOut()}><img alt="Profile Picture" src={firebase.auth().currentUser.photoURL} /> Sign Out!</a></div>            
            <h1>Welcome {firebase.auth().currentUser.displayName}</h1>
            
            <h2>Display timeline or tweets</h2>
            <h2>Post tweet, Reply to a tweet, Retweet a tweet</h2>
            <div className="centerContent">
              <div className="selfCenter">              
                <TwitterTimelineEmbed sourceType="profile" userId={firebase.auth().currentUser.providerData[0].uid} noFooter options={{height: 400}} />
                <TwitterShareButton url={'https://twitter.com/' } options={{ text: '#reactjs is awesome', via: 'sathi' }}  />
              </div>
            </div>
          </span>
        ):(
          <div className="siginpage">
          <h1>React Authenticate with Twitter OAuth</h1>
          <br></br>
          <h3>Please Sign In with Twitter Account</h3>
          <StyledFirebaseAuth uiConfig={this.uiConfig} firebaseAuth={firebase.auth()} />
          </div>
        )

        }
      </div>
    );
  }
}

export default App;
