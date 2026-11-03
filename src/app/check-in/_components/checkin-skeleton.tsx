export default function CheckinSkeleton() {
  return (
    <>
      <form>

        <select name="checkin-day" id="checkin-day">
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
        </select>

        <label htmlFor="fitness-note">Fitness Activity</label>

        <input
          type="checkbox"
          id="fitness-completed"
          name="fitness-completed"
        />

        <label htmlFor="fitness-completed">Completed?</label>

        <input
          type="text"
          id="fitness-note"
          name="fitness-note"
          placeholder="e.g General workout or cardio"
        />

        <label htmlFor="goal1-note">Goal 1 Progress</label>

        <input
          type="checkbox"
          id="goal1-completed"
          name="goal1-completed"
        />
        <label htmlFor="goal1-completed">Completed?</label>

        <input
          type="text"
          id="goal1-note"
          name="goal1-note"
        />

        <label htmlFor="goal2-note">
          Goal 2 Progress
        </label>

        <input
          type="checkbox" 
          id="goal2-completed"
          name="goal2-completed"
        />
        <label htmlFor="goal2-completed">
          Completed?
        </label>

        <input
          type="text"
          id="goal2-note"
          name="goal2-note"
        />

        <input
          type="checkbox"
          id="flex-used"
          name="flex-used"
        />
        <label htmlFor="flex-used">
          Used Flex Day?
        </label>

        <input
          type="checkbox"
          id="proof-supplied"
          name="proof-supplied"
        />

        <label htmlFor="proof-supplied">
          Proof Supplied?
        </label>

        <button type="submit">
          Save Daily Log
        </button>
      </form>
    </>
  );
}
