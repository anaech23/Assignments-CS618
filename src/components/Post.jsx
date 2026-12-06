import PropTypes from 'prop-types'
import { User } from './User.jsx'
import { Link } from 'react-router-dom'
import slug from 'slug'

export function Post({ title, contents, author, _id, fullPost = false }) {
  const authorId =
    typeof author === 'object' && author !== null ? author._id : author

  return (
    <article>
      {fullPost ? (
        <h3>{title}</h3>
      ) : (
        <Link to={`/posts/${_id}/${slug(title)}`}>
          <h3>{title}</h3>
        </Link>
      )}
      {fullPost && <div>{contents}</div>}
      {authorId && (
        <em>
          {fullPost && <br />}
          Written by <User id={authorId} />
        </em>
      )}
    </article>
  )
}

Post.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  author: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      username: PropTypes.string,
    }),
  ]),
  _id: PropTypes.string.isRequired,
  fullPost: PropTypes.bool,
}
