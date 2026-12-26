
import { useCallback, useEffect, useReducer } from "react";

const initialState = {
    contacts: [],
    loading: true,
    error: "",
};

function contactsReducer(state, action) {
    switch (action.type) {
        case "FETCH_SUCCESS":
            return {
                ...state,
                contacts: action.payload,
                loading: false,
                error: "",
            };

        case "FETCH_ERROR":
            return {
                ...state,
                loading: false,
                error: action.payload,
            };

        case "ADD":
            return {
                ...state,
                contacts: [...state.contacts, action.payload],
            };

        case "UPDATE":
            return {
                ...state,
                contacts: state.contacts.map((contact) =>
                    contact.id === action.payload.id
                        ? action.payload
                        : contact
                ),
            };

        case "DELETE":
            return {
                ...state,
                contacts: state.contacts.filter(
                    (contact) => contact.id !== action.payload
                ),
            };

        default:
            return state;
    }
}

export function useContacts() {
    const [state, dispatch] = useReducer(
        contactsReducer,
        initialState
    );

    const fetchContacts = useCallback(async () => {
        dispatch({ type: "FETCH_START" });

        try {
            const response = await fetch("/contacts.json");

            if (!response.ok) {
                throw new Error("Gagal mengambil data kontak.");
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error("Format data kontak tidak valid.");
            }

            dispatch({
                type: "FETCH_SUCCESS",
                payload: data,
            });
        } catch (error) {
            dispatch({
                type: "FETCH_ERROR",
                payload: error.message,
            });
        }
    }, []);

    useEffect(() => {
        fetchContacts();
    }, [fetchContacts]);

    const tambahKontak = (contact) => {
        dispatch({
            type: "ADD",
            payload: { ...contact, id: crypto.randomUUID() },
        });
    };

    const editKontak = (contact) => {
        dispatch({ type: "UPDATE", payload: contact });
    };

    const hapusKontak = (id) => {
        dispatch({ type: "DELETE", payload: id });
    };

    return {
        ...state,
        tambahKontak,
        editKontak,
        hapusKontak,
        fetchContacts,
    };
}
