from typing import List


def getMaximumSumOfStrengths(arr: List[int]) -> int:
    """
    Given an integer array, you may swap any number of disjoint adjacent pairs
    (each element can be swapped at most once). The strength of index i is
    arr[i] * (i + 1). Compute the maximum possible total strength.

    Approach
    --------
    - Base contribution is sum(arr[i] * (i + 1)).
    - Swapping adjacent elements at indices (i, i + 1) changes total by
      (arr[i] - arr[i + 1]). We can choose any set of non-adjacent indices i
      to apply these gains (a weighted independent set on a path).
    - Run classic DP over gains w[i] = arr[i] - arr[i + 1]:
        dp[i] = max(dp[i-1], dp[i-2] + w[i]) with dp[-1] = dp[-2] = 0.
    - Answer = base_sum + max_gain.
    """

    n = len(arr)
    if n == 0:
        return 0

    base_sum = 0
    for index, value in enumerate(arr):
        base_sum += value * (index + 1)

    # No adjacent pair to swap
    if n == 1:
        return base_sum

    # DP on gains for non-adjacent choices
    gains_count = n - 1
    # dp for i = -2 and -1 logically
    prev_two = 0  # dp[i-2]
    prev_one = max(0, arr[0] - arr[1])  # dp[0]

    for i in range(1, gains_count):
        gain = arr[i] - arr[i + 1]
        current = prev_one if prev_one >= prev_two + gain else prev_two + gain
        prev_two, prev_one = prev_one, current

    return base_sum + prev_one


def _run_cli() -> None:
    import sys

    data = [int(x) for x in sys.stdin.read().strip().split()]
    if not data:
        # Demonstration with the example from the prompt
        example = [2, 1, 4, 3]
        print(getMaximumSumOfStrengths(example))
        return

    # Accept formats:
    # - n followed by n numbers
    # - just the numbers (infer n)
    if len(data) >= 2 and data[0] == len(data) - 1:
        n = data[0]
        arr = data[1:1 + n]
    else:
        arr = data
    print(getMaximumSumOfStrengths(arr))


if __name__ == "__main__":
    _run_cli()

