-- 一次性：把历史上同一道题的重复错题合并成一条，错误次数累加
UPDATE wrong_questions
SET wrong_count = (
  SELECT COUNT(*) FROM wrong_questions w2
  WHERE w2.user_id = wrong_questions.user_id AND w2.q = wrong_questions.q
)
WHERE id IN (SELECT MIN(id) FROM wrong_questions GROUP BY user_id, q);

DELETE FROM wrong_questions
WHERE id NOT IN (SELECT MIN(id) FROM wrong_questions GROUP BY user_id, q);
