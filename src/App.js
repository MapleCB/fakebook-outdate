import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import NavBar from './components/navbar/NavBar';
import { connect } from 'react-redux';
import rolesConfig from './config/roles';
import * as allRoutes from './components/routes';

const { Header, Content } = Layout;

const PrivateRoute = ({ user, allowedRoles, children }) => {
  const userRole = user ? user.role : 'guest';
  const isAllowed = allowedRoles.includes(userRole);

  if (!isAllowed) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

class App extends React.Component {
  render() {
    const { user } = this.props;
    const role = user ? user.role : 'guest';
    const allowedRoutes = rolesConfig[role] ? rolesConfig[role].routes : [];

    return (
      <div className="App">
        <Layout>
          <Header style={{ height: 'max-content', lineHeight: '0' }}>
            <NavBar />
          </Header>
          <Content style={{ height: '95vh' }}>
            <Routes>
              <Route path="/login" element={<allRoutes.Login />} />
              {allowedRoutes.map((route) => {
                const Component = allRoutes[route.component];
                return (
                  <Route
                    key={route.url}
                    path={route.url}
                    element={
                      <PrivateRoute user={user} allowedRoles={[role]}>
                        <Component />
                      </PrivateRoute>
                    }
                  />
                );
              })}
              <Route path="*" element={<Navigate to={allowedRoutes.length > 0 ? allowedRoutes[0].url : '/login'} replace />} />
            </Routes>
          </Content>
        </Layout>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps, null)(App);
