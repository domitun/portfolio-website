import './Trajectory.css'

export default function Trajectory ({milestones = []}) {
    const listMilestones = milestones.map(m=>(
    <div key={m.duration} className="milestone">
        <div className='milestone-logo-container'>
            { m.logo ? <img className="milestone-logo" src={m.logo}></img> : null}
        </div>
        <div className='milestone-content'>
            <div className='milestone-relevant'>
                <div className="milestone-institution">{m.institution}</div>
                <div className='milestone-duration'>{m.duration}</div>
            </div>
            <div className="milestone-position">{m.position}</div>
            { m.tasks ? <ul className="milestone-tasks">
                    {m.tasks.map(t=><li key={t}>{t}</li>)}</ul>
                    : null}
        </div>
    </div>

    ))
    return (
        <div className='trajectory-container'>
            <div className='trajectory-timeline'>
                <svg width="1" height="100%">
                    <rect width="100%" height="100%" x="0" y="0" fill="var(--secondary)"></rect>
                </svg>
            </div>
            <div className='trajectory-milestones'>
                {listMilestones}
            </div>
        </div>
    )
}