import {useEffect, useState} from "react";

// Runs an API call when the component is shown and keeps track of its three states.
//
//   const {data, loading, error} = useFetch(getChapters, []);
//
// fetcher: a function that returns a promise (e.g. getChapters). Define it outside
//          the component, or it will be seen as "new" on every render and loop.
// initial: what `data` is before the answer has arrived.
export function useFetch(fetcher, initial = null) {
    const [data, setData] = useState(initial);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        // Ignore a late response if the user has already left the page.
        let ignore = false;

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
    }, [fetcher]);

    return {data, loading, error};
}