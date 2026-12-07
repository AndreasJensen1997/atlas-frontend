import {useEffect, useState} from "react";

// Runs an API call when the component is shown and keeps track of its three states.
//
//   const {data, loading, error} = useFetch(getChapters, []);                  // fetch once
//   const {data, loading, error} = useFetch(() => getOne(id), null, [id]);     // fetch again when id changes
//
// fetcher: a function that returns a promise.
// initial: what `data` is before the answer has arrived.
// deps:    values the call depends on. When one of them changes, the call is made again.
export function useFetch(fetcher, initial = null, deps = []) {
    const [data, setData] = useState(initial);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        // Ignore a late response if the user has already left the page.
        let ignore = false;

        // We are fetching (again), so start over. The linter prefers other
        // solutions, but one extra render is fine here.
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

    return {data, loading, error};
}