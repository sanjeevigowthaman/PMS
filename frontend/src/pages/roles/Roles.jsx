import MainLayout from "../../components/layout/MainLayout";

const Roles = () => {
  return (
    <MainLayout>
      <div style={{ padding: 20 }}>
        <h2>Roles Management</h2>
        <p>This page is for managing user roles. Currently, roles are hardcoded in the system.</p>
        <p>Available roles: Super Admin, Project Head, Project Lead, Team Member</p>
      </div>
    </MainLayout>
  );
};

export default Roles;