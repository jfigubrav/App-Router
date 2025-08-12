export default function HomePage() {
    const names = [
        'Ada Lovelace',
        'Grace Hopper',
        'Margaret Hamilton'
    ];
    
    return (
        <div>
            <h1>Hello World!</h1>
            <ul>
                {names.map((name) => (
                    <li key={name}>{name}</li>
                ))}
            </ul>
        </div>
    );
}