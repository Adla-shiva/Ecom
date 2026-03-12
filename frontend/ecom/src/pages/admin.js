function Admin({ isAdmin }) {
  if (!isAdmin) {
    return null;
  }

  return (
    <div>
      <h1>Admin Panel</h1>
      <p>Welcome, Admin!</p>
      {/* Admin functionalities can be added here */}
      <Postdata/>
      <Updatedata/>
      <Deletedata/>
    </div>
  );
}

export default Admin;