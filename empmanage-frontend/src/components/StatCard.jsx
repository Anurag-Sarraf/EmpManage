function StatCard({
    title,
    value,
    icon: Icon,
    color = 'blue',
    description
}) {

    return (

        <div className={`dashboard-stat-card stat-${color}`}>

            <div className="stat-card-header">

                <span className="stat-card-title">
                    {title}
                </span>

                <div className="stat-card-icon">

                    <Icon size={23} />

                </div>

            </div>

            <div className="stat-card-value">

                {value ?? '—'}

            </div>

            {description && (

                <div className="stat-card-description">

                    {description}

                </div>

            )}

        </div>

    );

}

export default StatCard;