import React, { useState } from "react";

import styles from "./styles.module.css";

type Example = "incorrect" | "recommended" | "optional";

const examples: Array<{ id: Example; label: string }> = [
  { id: "incorrect", label: "Top-Level App Comment" },
  { id: "recommended", label: "Pinned Comment Reply" },
  { id: "optional", label: "Optional Player Comment" },
];

export default function GameScoreCommentDemo(): React.ReactElement {
  const [activeExample, setActiveExample] = useState<Example>("incorrect");
  const [optionalMessage, setOptionalMessage] = useState("");
  const [postedMessage, setPostedMessage] = useState<string | null>(null);
  const isIncorrect = activeExample === "incorrect";
  const isRecommended = activeExample === "recommended";
  const isOptional = activeExample === "optional";
  const showScoreReply =
    isRecommended || (isOptional && postedMessage === "");
  const showCustomTopLevel =
    isOptional && postedMessage !== null && postedMessage.length > 0;

  const routeHint =
    postedMessage === null
      ? optionalMessage.trim()
        ? "With your message, the score can appear as a top-level comment."
        : "Leave this blank to reply to the pinned score prompt."
      : postedMessage
        ? "Your score and message appear as a top-level comment."
        : "Your score appears as a reply under the pinned prompt.";

  function handlePostComment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPostedMessage(optionalMessage.trim());
  }

  function handleMessageChange(value: string) {
    setOptionalMessage(value);
    setPostedMessage(null);
  }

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
          {isIncorrect
            ? "The app account posts a generic score as a top-level comment."
            : isOptional
              ? "Recommended: add a message to post at the top level, or leave it blank to reply under the pinned prompt."
              : "Recommended: the player chooses to reply to the pinned prompt."}
        </p>

        {isOptional ? (
          <ScoreApp
            message={optionalMessage}
            onMessageChange={handleMessageChange}
            onPostComment={handlePostComment}
            routeHint={routeHint}
          />
        ) : null}

        <article
          className={
            isOptional
              ? styles.commentsCard
              : `${styles.commentsCard} ${isIncorrect ? styles.rejectedSurface : styles.acceptableSurface}`
          }
        >
          {!isOptional ? (
            <StatusToolbar status={isIncorrect ? "Rejected" : "Acceptable"} />
          ) : null}
          <div className={styles.commentsHeader}>
            <strong>Comments</strong>
          </div>

          {isIncorrect ? (
            <div className={styles.comment}>
              <CommentMeta isApp name="daily-word-game" time="just now" />
              <p className={styles.commentBody}>
                u/puzzle_player: Score 7/10 · Solved in 22 seconds
              </p>
              <CommentActions />
            </div>
          ) : (
            <>
              <PinnedPrompt showScoreReply={showScoreReply} />
              {showCustomTopLevel ? (
                <div className={styles.comment}>
                  <CommentMeta name="puzzle_player" time="just now" />
                  <p className={styles.commentBody}>
                    Score 7/10 · Solved in 22 seconds
                    <br />
                    {postedMessage}
                  </p>
                  <CommentActions />
                </div>
              ) : null}
            </>
          )}
        </article>
      </div>
    </section>
  );
}

function ScoreApp({
  message,
  onMessageChange,
  onPostComment,
  routeHint,
}: {
  message: string;
  onMessageChange: (value: string) => void;
  onPostComment: (event: React.FormEvent<HTMLFormElement>) => void;
  routeHint: string;
}) {
  return (
    <div
      aria-label="Game score comment form"
      className={`${styles.scoreApp} ${styles.acceptableSurface}`}
      role="region"
    >
      <StatusToolbar status="Acceptable" />
      <div className={styles.appBody}>
        <div className={styles.centerPanel}>
          <h4>Comment your score</h4>
          <p className={styles.scoreSummary}>
            Your score: 7/10 · Solved in 22 seconds
          </p>
          <form className={styles.scoreForm} onSubmit={onPostComment}>
            <label className={styles.srOnly} htmlFor="score-comment-input">
              Add a message (optional)
            </label>
            <textarea
              aria-label="Add a message (optional)"
              className={styles.scoreTextarea}
              id="score-comment-input"
              onChange={(event) => onMessageChange(event.target.value)}
              placeholder="Add a message (optional)"
              rows={3}
              value={message}
            />
            <button className={styles.scoreSubmit} type="submit">
              Post comment
            </button>
          </form>
          <p aria-live="polite" className={styles.routeHint}>
            {routeHint}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusToolbar({ status }: { status: "Rejected" | "Acceptable" }) {
  return (
    <div className={styles.appToolbar}>
      <span
        className={
          status === "Rejected" ? styles.rejectedPill : styles.acceptablePill
        }
      >
        {status}
      </span>
    </div>
  );
}

function PinnedPrompt({ showScoreReply }: { showScoreReply: boolean }) {
  return (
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

      {showScoreReply ? (
        <div className={styles.replyThread}>
          <div className={styles.comment}>
            <CommentMeta name="puzzle_player" time="just now" />
            <p className={styles.commentBody}>
              Score 7/10 · Solved in 22 seconds
            </p>
            <CommentActions />
          </div>
        </div>
      ) : null}
    </div>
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
