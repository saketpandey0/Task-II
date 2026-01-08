export const api = {
    getNotes: () => fetch("/api/notes").then(res => res.json()),

    createNote: (data: { title: string; content: string }) =>
        fetch("/api/notes", {
            method: "POST",
            body: JSON.stringify(data),
        }).then(res => res.json()),

    updateNote: (id: string, data: any) =>
        fetch(`/api/notes/${id}`, {
            method: "PUT",
            body: JSON.stringify(data),
        }).then(res => res.json()),

    deleteNote: (id: string) =>
        fetch(`/api/notes/${id}`, {
            method: "DELETE",
        }),
};
