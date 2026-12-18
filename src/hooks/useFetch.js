// ===== IMPORTS =====
import { useEffect, useState } from "react";

// ===== HOOK =====

// Runs an API call when the component is shown and keeps track of data, loading and error.
//   useFetch(getChapters, [])              fetch once
//   useFetch(() => getOne(id), null, [id]) fetch again when id changes
// initial: what data is before the answer arrives. deps: when one of them changes, the call runs again.
export function useFetch(fetcher, initial = null, deps = []) {
    const [data, setData] = useState(initial);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        // Ignore a late answer if the user has already left the page
        let ignore = false;

        // Fetching (again), so start over. One extra render is fine here.
        /* eslint-disable react-hooks/set-state-in-effect */
        setLoading(true);
        setError("");
        /* eslint-enable react-hooks/set-state-in-effect */

        fetcher()
            .then((result) => {
                if (!ignore) setData(result);
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    return { data, loading, error };
}
