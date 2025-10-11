import { useEffect, useState } from "react";

const useOnline = () => {
    const [onlineStatus, setOnlineStatus] = useState(true);
    const beingOnline = () => {
        setOnlineStatus(true);
    };
    const beingOffline = () => {
        setOnlineStatus(false);
    };

    const addOnlinStatus = () => {
        window.addEventListener('online', beingOnline);
        window.addEventListener('offline', beingOffline)
    };

    useEffect(() => {

        addOnlinStatus();

        return () => {
            window.removeEventListener('online', beingOnline);
            window.removeEventListener('offline', beingOffline);
        }
    }, []);

    return onlineStatus;
};

export default useOnline;