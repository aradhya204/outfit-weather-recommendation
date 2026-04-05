@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.  See the NOTICE file
@REM distributed with this work for additional information
@REM regarding copyright ownership.  The ASF licenses this file
@REM to you under the Apache License, Version 2.0 (the
@REM "License"); you may not use this file except in compliance
@REM with the License.  You may obtain a copy of the License at
@REM
@REM    http://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing,
@REM software distributed under the License is distributed on an
@REM "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
@REM KIND, either express or implied.  See the License for the
@REM specific language governing permissions and limitations
@REM under the License.
@REM ----------------------------------------------------------------------------

@REM Begin all REM://docs.oracle.com/javase/tutorial/essential/environment/variables.html
@REM
@REM   JAVA_HOME - location of a JDK home dir
@REM   MAVEN_OPTS - parameters passed to the Java VM when running Maven

@IF "%__MVNW_ARG0_NAME__%"=="" (SET __MVNW_ARG0_NAME__=%~nx0)
@SET __MVNW_CMD__=
@SET __MVNW_ERROR__=
@SET __MVNW_PSMODULEP_SAVE=%PSModulePath%
@SET PSModulePath=
@FOR /F "usebackq tokens=1* delims==" %%A IN (`powershell -noprofile "& {$scriptDir='%~dp0'; $defaultProperties=@{'distributionUrl' = 'https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip'}; $distProperties = $scriptDir + '.mvn\wrapper\maven-wrapper.properties'; if (Test-Path $distProperties) { $defaultProperties = @{}; Get-Content $distProperties | ForEach-Object { if ($_ -match '^([^=]+)=(.*)$') { $defaultProperties[$matches[1].Trim()] = $matches[2].Trim() } } }; $distributionUrl = $defaultProperties['distributionUrl']; $wrapperJar = $scriptDir + '.mvn\wrapper\maven-wrapper.jar'; if (!(Test-Path $wrapperJar)) { $wrapperUrl = $defaultProperties['wrapperUrl']; if ($wrapperUrl) { Invoke-WebRequest -Uri $wrapperUrl -OutFile $wrapperJar -UseBasicParsing } }; $MAVEN_PROJECTBASEDIR = $scriptDir; $MAVEN_HOME_PARENT = $env:LOCALAPPDATA + '\..\..\'; $distributionUrlName = $distributionUrl.Substring($distributionUrl.LastIndexOf('/') + 1); $distributionUrlNameMain = $distributionUrlName.Replace('-bin.zip', '').Replace('-bin.tar.gz', ''); $MAVEN_HOME = $env:USERPROFILE + '\.m2\wrapper\dists\' + $distributionUrlNameMain; if (!(Test-Path $MAVEN_HOME)) { New-Item -ItemType Directory -Path $MAVEN_HOME -Force | Out-Null; $zipFile = $MAVEN_HOME + '\' + $distributionUrlName; Invoke-WebRequest -Uri $distributionUrl -OutFile $zipFile -UseBasicParsing; Expand-Archive -Path $zipFile -DestinationPath $MAVEN_HOME -Force; Remove-Item $zipFile }; $mavenDirs = Get-ChildItem $MAVEN_HOME -Directory | Where-Object { $_.Name -like 'apache-maven-*' }; if ($mavenDirs) { $MAVEN_HOME = $mavenDirs[0].FullName }; Write-Output ('JAVA_EXE=' + (Get-Command java).Source); Write-Output ('MVNW_EXEC=' + $MAVEN_HOME + '\bin\mvn.cmd')}"`) DO @SET "%__MVNW_CMD__%%%A"="%%B"
@SET PSModulePath=%__MVNW_PSMODULEP_SAVE%

@IF "%__MVNW_ERROR__%"=="" (
  %__MVNW_CMD__MVNW_EXEC% %*
)
