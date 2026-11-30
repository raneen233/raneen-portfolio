function ProjectCard({ project }) {
  const { title, tag, summary, points, stack, image, gallery, live, repo, featured } = project

  return (
    <article className={`project ${featured ? 'project--featured' : ''}`}>
      <div className="project__media">
        {image ? (
          <img src={image} alt={`${title} screenshot`} loading="lazy" />
        ) : (
          <div className="project__placeholder" aria-hidden="true">
            {title.charAt(0)}
          </div>
        )}
      </div>

      <div className="project__body">
        <div className="project__meta">
          <span>Frontend</span>
          <span className={featured ? 'project__badge' : ''}>{tag}</span>
        </div>

        <h3>{title}</h3>
        <p className="project__summary">{summary}</p>

        {points.length > 0 && (
          <ul className="project__points">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}

        <ul className="project__stack">
          {stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        {(live || repo) && (
          <div className="project__links">
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                Live demo
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noopener noreferrer" className="btn">
                Code
              </a>
            )}
          </div>
        )}
      </div>

      {gallery && gallery.length > 0 && (
        <ul className="project__gallery">
          {gallery.map((g) => (
            <li key={g.src}>
              <a href={g.src} target="_blank" rel="noopener noreferrer">
                <img src={g.src} alt={g.alt} loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

export default ProjectCard