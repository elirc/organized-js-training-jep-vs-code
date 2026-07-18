import { Navigate, useLocation } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import LoadingSpinner from '../common/LoadingSpinner';

function RequireUser({ children }) {
    const { user, isLoading } = useUser();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="container">
                <LoadingSpinner message="Loading profile..." />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/profile" state={{ from: location }} replace />;
    }

    return children;
}

export default RequireUser;
