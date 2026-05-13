export const getData = async (setUsers, setLoading, setError) => {
    try {
        
        setLoading(true);
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) throw new Error('Error al obtener datos del fetch');
        const data = await response.json();
        
        setUsers(data);

    } catch (error) {
    setError('Error:', error.message);

    } finally {
        setLoading(false);
    }
};