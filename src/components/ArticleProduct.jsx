import styles from './styles/ArticleProduct.module.css';

export default function ArticleProduct({ user }) {

    return (
        <article>
            <img src={user.thumbnail} alt={user.description} />
            <h3>{user.title}</h3>

            {user.tags.map((tag, index) => (<span key={index}>{tag} </span>))} < br />

            <span><b>$ {user.price}</b></span>
        </article>
    )
};