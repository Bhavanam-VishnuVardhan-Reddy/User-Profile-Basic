import './index.css';

function UserCard(props) {
    const { eachUser } = props;
    const { name, email, phone, website, address, company } = eachUser;

    return (
        <div className='user-card'>
            <div>
                <img
                className="user-avatar"
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}&mood=happy`}
                alt="avatar"
                />
            </div>
            <div className="user-details">
                <h2>{name}</h2>
                <p><span>Email:</span> {email}</p>
                <p><span>Phone:</span> {phone}</p>
                <p><span>Company:</span> {company.name}</p>
                <p><span>Website:</span> {website}</p>
                <p><span>Address:</span> {address.street}, {address.suite}, {address.city}, {address.zipcode}</p>
            </div>
        </div>
    );
}

export default UserCard;
