import FleetDriveLocal
import IndexedMasks

/- Executable checker for the archived Drive O/P/M/D/X plans on tagged digits.
   The interface treats generator output, centre choice and the turn tag as input. -/
namespace Makkah.DriveTraceRefinement
open Makkah.Formal Makkah.Composition
set_option autoImplicit false

abbrev State := Int × Int

inductive Op where
  | plus | minus | reopen
  deriving DecidableEq, Repr

local instance (d : Int) : Decidable (legalDigit d) :=
  inferInstanceAs (Decidable (0 ≤ d ∧ d ≤ 9))

local instance (a : Int) : Decidable (bounded a) :=
  inferInstanceAs (Decidable (-20 ≤ a ∧ a ≤ 20))

local instance (a c : Int) : Decidable (terminal a c) :=
  inferInstanceAs (Decidable
    ((a = -1 ∧ c = 1) ∨ (a = 1 ∧ c = 1) ∨
      (a = -2 ∧ c = 2) ∨ (a = 0 ∧ c = 2) ∨ (a = 2 ∧ c = 2)))

def decode : List Char → Option (List Op)
  | [] => some []
  | 'P' :: rest => (decode rest).map (Op.plus :: ·)
  | 'M' :: rest => (decode rest).map (Op.minus :: ·)
  | 'D' :: 'X' :: rest => (decode rest).map (Op.reopen :: ·)
  | _ => none

def check (a c : Int) : List Op → List Digit → Option State
  | [], [] => some (a,c)
  | .plus :: os, (d,_) :: xs =>
      if legalDigit d ∧ bounded (a+d) then check (a+d) c os xs else none
  | .minus :: os, (d,_) :: xs =>
      if legalDigit d ∧ bounded (a-d) then check (a-d) c os xs else none
  | .reopen :: os, (z,_) :: (d,turn) :: xs =>
      if a = 0 ∧ c = 1 ∧ z = 0 ∧ turn = false ∧ legalDigit d ∧ bounded (10-d)
      then check (10-d) 2 os xs else none
  | _, _ => none

def transcript : List Op → List Digit → List State
  | .plus :: os, (d,_) :: xs => (d,0) :: transcript os xs
  | .minus :: os, (d,_) :: xs => (-d,0) :: transcript os xs
  | .reopen :: os, _ :: (d,_) :: xs => (0,0) :: (10-d,1) :: transcript os xs
  | _, _ => []

theorem checked_trace_sound {a c b e : Int} {os : List Op} {xs : List Digit}
    (h : check a c os xs = some (b,e)) :
    Run a c xs b e ∧ (transcript os xs).length = xs.length ∧
      applyDeltas (transcript os xs) (a,c) = (b,e) := by
  induction os generalizing a c xs with
  | nil =>
    cases xs with
    | nil =>
      simp [check] at h
      obtain ⟨rfl,rfl⟩ := h
      exact ⟨Run.done _ _, rfl, rfl⟩
    | cons x xs => simp [check] at h
  | cons op os ih =>
    cases xs with
    | nil => cases op <;> simp [check] at h
    | cons x xs =>
      obtain ⟨d,f⟩ := x
      cases op with
      | plus =>
        by_cases guard : legalDigit d ∧ bounded (a+d)
        · obtain ⟨run,len,play⟩ := ih (by simpa [check,guard] using h)
          exact ⟨Run.plus guard.1 guard.2 run, by simp [transcript,len],
            by simpa [transcript,applyDeltas] using play⟩
        · simp [check,guard] at h
      | minus =>
        by_cases guard : legalDigit d ∧ bounded (a-d)
        · obtain ⟨run,len,play⟩ := ih (by simpa [check,guard] using h)
          exact ⟨Run.minus guard.1 guard.2 run, by simp [transcript,len],
            by simpa [transcript,applyDeltas,Int.sub_eq_add_neg] using play⟩
        · simp [check,guard] at h
      | reopen =>
        cases xs with
        | nil => simp [check] at h
        | cons y ys =>
          obtain ⟨v,turn⟩ := y
          by_cases guard : a = 0 ∧ c = 1 ∧ d = 0 ∧ turn = false ∧
              legalDigit v ∧ bounded (10-v)
          · have hs : check (10-v) 2 os ys = some (b,e) := by
              simpa [check,guard] using h
            obtain ⟨rfl,rfl,rfl,rfl,hd,hb⟩ := guard
            obtain ⟨run,len,play⟩ := ih hs
            exact ⟨Run.restart hd hb run, by simp [transcript,len],
              by simpa [transcript,applyDeltas] using play⟩
          · simp [check,guard] at h

theorem run_has_checked_plan {a c b e : Int} {xs : List Digit} (run : Run a c xs b e) :
    ∃ os, check a c os xs = some (b,e) := by
  induction run with
  | done => exact ⟨[], rfl⟩
  | plus hd hb _ ih =>
    obtain ⟨os,h⟩ := ih
    exact ⟨.plus :: os, by simp [check,hd,hb,h]⟩
  | minus hd hb _ ih =>
    obtain ⟨os,h⟩ := ih
    exact ⟨.minus :: os, by simp [check,hd,hb,h]⟩
  | restart hd hb _ ih =>
    obtain ⟨os,h⟩ := ih
    exact ⟨.reopen :: os, by simp [check,hd,hb,h]⟩

theorem checked_plan_iff_run (a c b e : Int) (xs : List Digit) :
    (∃ os, check a c os xs = some (b,e)) ↔ Run a c xs b e :=
  ⟨fun ⟨_,h⟩ => (checked_trace_sound h).1, run_has_checked_plan⟩

def checkPart (d : Int) (xs : List Digit) : List Char → Option (State × List State)
  | 'O' :: rest => do
      let os ← decode rest
      let t ← check (10-d) 1 os xs
      if legalDigit d ∧ bounded (10-d) ∧ terminal t.1 t.2 then
        some (t, (10-d,1) :: transcript os xs ++ FleetDriveLocal.settle t.1 t.2)
      else none
  | _ => none

theorem checked_part_sound {d b e : Int} {xs : List Digit} {plan : List Char}
    {log : List State} (h : checkPart d xs plan = some ((b,e),log)) :
    ClosedWith d xs e ∧ applyDeltas log (0,0) = (0,0) ∧
      applyDeltas (inverseDeltas log) (0,0) = (0,0) := by
  cases plan with
  | nil => simp [checkPart] at h
  | cons op rest =>
    by_cases hop : op = 'O'
    · subst op
      cases hd : decode rest with
      | none => simp [checkPart, hd] at h
      | some os =>
        cases hc : check (10-d) 1 os xs with
        | none => simp [checkPart, hd, hc] at h
        | some t =>
          obtain ⟨a,c⟩ := t
          by_cases guard : legalDigit d ∧ bounded (10-d) ∧ terminal a c
          · simp [checkPart, hd, hc, guard] at h
            obtain ⟨⟨rfl,rfl⟩,rfl⟩ := h
            obtain ⟨run,_,play⟩ := checked_trace_sound hc
            have forward : applyDeltas ((10-d,1) :: transcript os xs ++
                FleetDriveLocal.settle a c) (0,0) = (0,0) := by
              simpa [applyDeltas,deltas_append,play] using
                (FleetDriveLocal.terminal_settlement a c guard.2.2).1
            refine ⟨⟨guard.1,guard.2.1,a,run,guard.2.2⟩,forward,?_⟩
            simpa only [forward] using inverse_replay
              ((10-d,1) :: transcript os xs ++ FleetDriveLocal.settle a c) (0,0)
          · simp [checkPart, hd, hc, guard] at h
    · simp [checkPart, hop] at h

theorem checked_plan_iff_mask_accepts (d : Int) (xs : List Digit)
    (hd : legalDigit d) (legal : ∀ x ∈ xs, legalDigit x.1) :
    (∃ os b c, check (10-d) 1 os xs = some (b,c) ∧ terminal b c) ↔
      ForwardMasks.terminalBits (ForwardMasks.runMasks (ForwardMasks.initial (10-d)) xs) = true := by
  rw [ForwardMasks.terminal_bits_closed_iff d xs hd legal]
  constructor
  · rintro ⟨os,b,c,h,ht⟩
    refine ⟨c,hd,?_,b,(checked_trace_sound h).1,ht⟩
    unfold legalDigit at hd
    unfold bounded
    omega
  · rintro ⟨c,_,_,b,run,ht⟩
    obtain ⟨os,h⟩ := run_has_checked_plan run
    exact ⟨os,b,c,h,ht⟩

def taggedStream (digits : List Int) (center : Nat) : List Digit :=
  let forward := digits.drop (center+1)
  let backward := (digits.take center).reverse
  (forward ++ backward).mapIdx (fun i d => (d, i == forward.length))

theorem tagged_stream_length (digits : List Int) (center : Nat) (h : center < digits.length) :
    (taggedStream digits center).length + 1 = digits.length := by
  simp [taggedStream,List.length_take, Nat.min_eq_left (Nat.le_of_lt h)]
  omega

def checkBody (body plan : String) (center : Nat) : Option (State × List State) := do
  let chars := body.toList
  if !(chars.all Char.isDigit) || center == 0 || decide (chars.length ≤ center + 1) then none else
    let digits := chars.map fun d => (d.toNat : Int) - '0'.toNat
    if digits[center]? != some 0 then none else
      match taggedStream digits center with
      | [] => none
      | (first,_) :: rest => checkPart first rest plan.toList

def receipt (body plan : String) (center : Nat) : Option (State × Nat × Bool × Bool) :=
  (checkBody body plan center).map fun (pre,log) =>
    (pre, log.length, applyDeltas log (0,0) == (0,0),
      applyDeltas (inverseDeltas log) (0,0) == (0,0))
end Makkah.DriveTraceRefinement
