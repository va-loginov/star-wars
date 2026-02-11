const Friend = ({friend, pos}) => {
    let styles = "col-sm-4 p-1";
    if (pos === 8) {
        styles += " rounded-bottom-right";
    }
    if (pos === 6) {
        styles += " rounded-bottom-left";
    }
    return (
        <img className={styles} src={friend} alt="Friend"/>
    )
}

export default Friend;