import * as React from "react";
import classes from './List.module.css'
import type {ListItem} from "../../shared/types/list.ts";

interface ListProps {
    items: ListItem[];
}

const List: React.FC<ListProps> = ({items}) => {
    return (
        <div className={classes.list}>
        {items.map(item =>
                <div className={classes.listItem} key={item.title}>
                    <div className={classes.title}>{item.title}</div>
                    <span className={classes.linksContainer}>
                        {item.links.map(link =>
                            <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={classes.link}
                            >
                                {link.label}
                            </a>
                        )}
                    </span>
                </div>
            )}
        </div>
    );
};

export default List;