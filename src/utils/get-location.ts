import { useEffect, useState } from "react";

function useCurrentLocation() {
    const [location, setLocation] = useState({
        lat: 0,
        lng: 0
    });

    useEffect(() => {
        if (!navigator.geolocation) {
            alert("Geolocation غير مدعوم!");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLocation({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                });
            },
            (err) => console.error(err)
        );
    }, []);

    return location;
}

export default useCurrentLocation;