def calculate_total(price,quantity):
  return price*quantity

total=calculate_total(100,2)
print(total)

import subprocess

def run_command(user_input):
  return subprocess.run(
    user_input,
    shell=True,
    capture_output=True
  )
import subprocess

def check_command(user_input):
  return subprocess.run(
    user_input,
    shell=True,
    capture_output=True
  )
  def calculate_total(price,quantity):
    return price*quantity

total=calculate_total(100,2)
print(total)
#Testing PR Sentinel webhook integration
