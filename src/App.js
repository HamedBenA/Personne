import React, { Component } from "react";
import Profile from "./Profile";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      Personne: {
        fullName: "Hamed Ben Abdallah",
        bio: "Développeur passionné par React et les technologies web modernes.",
        imgSrc: "https://www.shutterstock.com/image-vector/male-avatar-icon-unknown-anonymous-260nw-2206319795.jpg",
        profession: "Développeur Full-Stack",
      },
      montre: false,
      tempsEcoule: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        tempsEcoule: prevState.tempsEcoule + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({ montre: !prevState.montre }));
  };

  render() {
    const { Personne, montre, tempsEcoule } = this.state;

    return (
      <div className="App">
        <h1>Gestion du State et Cycle de Vie en React</h1>

        <button onClick={this.toggleShow} className="btn">
          {montre ? "Cacher le profil" : "Afficher le profil"}
        </button>

        {montre && <Profile data={Personne} />}

        <p>⏱ Temps écoulé depuis le montage : {tempsEcoule} secondes</p>
      </div>
    );
  }
}

export default App;
