import React, { useState } from "react";

import styles from "./styles.module.css";

type Example = "incorrect" | "recommended";

const examples: Array<{ id: Example; label: string }> = [
  { id: "incorrect", label: "Incorrect: top-level app comment" },
  { id: "recommended", label: "Recommended: player reply" },
];

export default function GameScoreCommentDemo(): React.ReactElement {
  const [activeExample, setActiveExample] = useState<Example>("incorrect");
  const isRecommended = activeExample === "recommended";

  return (
    <section aria-label="Game score comment examples" className={styles.wrapper}>
      <div
        aria-label="Score comment pattern"
        className={styles.tabs}
        role="tablist"
      >
        {examples.map((example) => (
          <button
            aria-controls={"score-comment-panel-" + example.id}
            aria-selected={activeExample === example.id}
            className={
              activeExample === example.id ? styles.activeTab : styles.tab
            }
            id={"score-comment-tab-" + example.id}
            key={example.id}
            onClick={() => setActiveExample(example.id)}
            role="tab"
            type="button"
          >
            {example.label}
          </button>
        ))}
      </div>

      <div
        aria-labelledby={"score-comment-tab-" + activeExample}
        className={styles.panel}
        id={"score-comment-panel-" + activeExample}
        role="tabpanel"
      >
        <p className={styles.instructions}>
          {isRecommended
            ? "The player chooses to reply to the pinned prompt."
            : "The app account posts a generic score as a top-level comment."}
        </p>

        <article className={styles.post}>
          <div className={styles.communityMeta}>
            <span aria-hidden="true" className={styles.communityIcon}>
              r/
            </span>
            <strong>dailywordgame</strong>
            <span className={styles.dot}>·</span>
            <span>Posted by daily-word-game</span>
            <span className={styles.appBadge}>App</span>
            <span className={styles.dot}>·</span>
            <span>1 hr. ago</span>
          </div>

          <h3 className={styles.postTitle}>Daily Word Puzzle #42</h3>
          <p className={styles.postBody}>
            Can you solve today&apos;s puzzle? Open the game to play.
          </p>

          <div aria-hidden="true" className={styles.postActions}>
            <span>↑ &nbsp;128&nbsp; ↓</span>
            <span>◯ &nbsp;24 comments</span>
            <span>↗ &nbsp;Share</span>
          </div>

          <div className={styles.commentsHeader}>
            <strong>Comments</strong>
            <span>Sort by: Best⌄</span>
          </div>

          {!isRecommended ? (
            <div className={styles.comment}>
              <CommentMeta isApp name="daily-word-game" time="just now" />
              <p className={styles.commentBody}>
                u/puzzle_player: Score 7/10 · Solved in 22 seconds
              </p>
              <CommentActions />
            </div>
          ) : (
            <div className={styles.comment}>
              <CommentMeta
                isApp
                isPinned
                name="daily-word-game"
                time="1 hr. ago"
              />
              <p className={styles.commentBody}>
                Reply with your score after you finish today&apos;s puzzle.
              </p>
              <CommentActions />

              <div className={styles.replyThread}>
                <div className={styles.comment}>
                  <CommentMeta name="puzzle_player" time="just now" />
                  <p className={styles.commentBody}>
                    Score 7/10 · Solved in 22 seconds
                  </p>
                  <CommentActions />
                </div>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}

function CommentMeta({
  isApp = false,
  isPinned = false,
  name,
  time,
}: {
  isApp?: boolean;
  isPinned?: boolean;
  name: string;
  time: string;
}) {
  return (
    <div className={styles.commentMeta}>
      <span
        aria-hidden="true"
        className={
          isApp
            ? styles.commentAvatar + " " + styles.appAvatar
            : styles.commentAvatar
        }
      >
        {isApp ? "r/" : "p"}
      </span>
      <strong>{name}</strong>
      {isApp ? <span className={styles.appBadge}>App</span> : null}
      {isPinned ? <span className={styles.pinnedBadge}>📌 Pinned</span> : null}
      <span className={styles.dot}>·</span>
      <span>{time}</span>
    </div>
  );
}

function CommentActions() {
  return (
    <div aria-hidden="true" className={styles.commentActions}>
      <span>↑ 1 ↓</span>
      <span>◯ Reply</span>
      <span>↗ Share</span>
      <span>···</span>
    </div>
  );
}
