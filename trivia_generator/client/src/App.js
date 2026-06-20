import React, { Component } from 'react';
import Header from './components/Header';
import Rules from './pages/Rules';
import Home from './pages/Home';
import Questions from './pages/Questions';
import { Routes, Route } from "react-router-dom";
import Submission from './pages/Submission';
import Footer from './components/Footer';

class App extends Component {

  render() {
    return (
      <div className="App" style={styles.page}>
            <Header />
            <main>
              <section style={styles.body}>
                <Routes>
                  <Route path='/' element={<Home />} />
                  <Route path="rules" element={<Rules />} />
                  <Route path='questions' element={<Questions />} />
                  <Route path='submission' element={<Submission />} />
                </Routes>
              </section>
            </main>
            <Footer />
      </div>
    );
  }
}

export default App;

const styles = {
  page: {
    margin: '0',
    padding: '0',
  },
  body: {
    width: "70%",
    display: 'flex',
    justifyContent: 'space-around',
    paddingLeft: '15%',
    paddingRight: '15%',
    paddingTop: '2%',
    paddingBotton: "2%"
  }
}