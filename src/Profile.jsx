import React, { useEffect, useState } from "react";
import axios from "axios";
function Profile() {
  const [profile, setProfile] = useState(null);
  const [followers, setFollowers] = useState([]);
  const [unfollowed,setUnFollowed]=useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:3000/profile") //get req
      .then((data) => {
        setProfile(data.data);
       
      }) //fet data only
      .catch((err) => console.log(err));
    axios
      .get("http://localhost:3000/followers")
      .then((data) => setFollowers(data.data))
      .catch((err) => console.log(err));
  }, [unfollowed]);

  function handleOnChange(e) {
    setProfile((prev) => ({
      ...prev, //spread operator
      [e.target.name]: e.target.value,
    }));
  }

  //update api
  const handleUpdate = async () => {
    axios
      .put("http://localhost:3000/profile", profile)
      .then(console.log("updated"))
      .catch((err) => console.log(err));
  };
//delete api
 const handleUnFollow=async(id)=>{
    axios.delete(`http://localhost:3000/followers/${id}`)
    .then(alert("un followed"))
    .then(setUnFollowed(!unfollowed))
    .catch((err) => console.log(err));

 };


  return (
    <div className="m-5">
      {profile ? (
        <div>
          <img
            src={profile.profilePic}
            className="profile rounded-circle"
            alt="profile"
          />
          <h5>{profile.username}</h5>

          <input
            type="text"
            value={profile.username}
            name="username"
            className="form-control my-4"
            onChange={handleOnChange}
          />
          <input
            type="text"
            name="profilePic"
            value={profile.profilePic}
            className="form-control"
            onChange={handleOnChange}
          />
          <button className="btn btn-primary my-4" onClick={handleUpdate}>
            update
          </button>
        </div>
      ) : (
        <div>Loading profile</div>
      )}
      {followers.length > 0 ? (
        followers.map((follower) => <div key={follower.id} className="d-flex my-2">
            {follower.username}
            <button className="btn btn-secondary ms-auto" onClick={()=>(handleUnFollow(follower.id))}>un Follow</button>
        </div>)
      ) : (
        <p>Loading followers</p>
      )}
    </div>
  );
}

export default Profile;
