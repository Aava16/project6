import React, { Component } from "react";
import "./App.css";
import { APIURL, callApi } from "./lib.js";

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      data: [],
      showpopup: false,
      userdata: null,
      loading: true,
      error: null
    };
  }

  componentDidMount() {
    callApi(
      "GET",
      APIURL,
      null,
      (res) => {
        this.setState({
          data: Array.isArray(res) ? res : [],
          loading: false
        });
      },
      (err) => {
        this.setState({
          error: err.message,
          loading: false
        });
      }
    );
  }

  showUserInfo = (user) => {
    this.setState({
      showpopup: true,
      userdata: user
    });
  };

  closeUserInfo = () => {
    this.setState({
      showpopup: false,
      userdata: null
    });
  };

  render() {
    const { data, showpopup, userdata, loading, error } = this.state;

    return (
      <div>
        <div className="headder">
          Example for APIs, Fetch Function Conditional Rendering
        </div>

        <div className="section">
          <h1>Welcome</h1>

          {loading && <p>Loading data...</p>}
          {error && <p style={{ color: "red" }}>Error: {error}</p>}

          {!loading && !error && (
            <table border="1" cellPadding="8">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>UserName</th>
                  <th>Email</th>
                </tr>
              </thead>

              <tbody>
                {data.length > 0 ? (
                  data.map((user) => (
                    <tr
                      key={user.id}
                      onClick={() => this.showUserInfo(user)}
                      style={{ cursor: "pointer" }}
                    >
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4">No Data Available</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>

        <div className="footer">
          Copyright@2026. All rights reserved.
        </div>

        {/* POPUP */}
        {showpopup && userdata && (
          <div className="overlay">
            <div className="popup">
              <div className="popupHeader">
                <button onClick={this.closeUserInfo}>X</button>
              </div>

              <div className="popupSection">
                <p><b>ID:</b> {userdata?.id}</p>
                <p><b>Name:</b> {userdata?.name}</p>
                <p><b>Username:</b> {userdata?.username}</p>
                <p><b>Email:</b> {userdata?.email}</p>

                <p>
                  <b>Address:</b>{" "}
                  {userdata?.address?.street},{" "}
                  {userdata?.address?.city} -{" "}
                  {userdata?.address?.zipcode}
                </p>

                <p><b>Phone:</b> {userdata?.phone}</p>
                <p><b>Website:</b> {userdata?.website}</p>

                <p>
                  <b>Company:</b>{" "}
                  {userdata?.company?.name}
                  <br />
                  {userdata?.company?.bs}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}